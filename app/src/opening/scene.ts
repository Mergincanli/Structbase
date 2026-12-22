// Draws the paper and the floor with WebGL 2, without a library.
import { backOfRoll, fibres, frontOfSheet, type Sheet } from './paper';
import { bend, moment, ROLL, shade, shadows, shape, SLICES, SPOTS, STEPS, still } from './roll';
import { COVER_VS, DEPTH_FS, PAPER_FS, SHEET_FS, SHEET_VS, TABLE_FS, TABLE_VS, WEAR_FS, WOOD_FS } from './shaders';

const rad = Math.PI / 180;
const LENS = 38 * rad;
const COLUMNS = 72;
const pause = (ms = 0) => new Promise<void>((done) => { setTimeout(done, ms); });

interface Program { p: WebGLProgram; at: Record<string, { type: number; place: WebGLUniformLocation }> }
type Task = 'sheet' | 'depth' | 'table' | 'paper' | 'wear' | 'wood';
interface Mesh { vao: WebGLVertexArrayObject; count: number }
type Values = Record<string, number | number[]>;
/** The pictures, and the slot each one keeps on the graphics card. */
const SLOT = { front: 0, back: 1, shade: 2, wood: 3, paper: 4, wear: 5, shape: 6, fibre: 7 };
type Picture = keyof typeof SLOT;

export class Scene {
  /** Below 1 the picture is drawn smaller than the window, for a slow graphics card. */
  sharpness = 1;
  private sheet!: Sheet;
  private pictures = {} as Record<Picture, WebGLTexture>;
  private programs: Record<Task, Program>;
  private roll: Mesh;
  private table: Mesh;
  private view = new Float32Array(16);

  /** Nothing without a real graphics card: on the processor alone the opening would only stutter. */
  static on(canvas: HTMLCanvasElement): Scene | null {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, failIfMajorPerformanceCaveat: true });
    return gl && new Scene(gl, canvas);
  }

  private constructor(private gl: WebGL2RenderingContext, private canvas: HTMLCanvasElement) {
    this.programs = {
      sheet: this.program(SHEET_VS, SHEET_FS), depth: this.program(SHEET_VS, DEPTH_FS), table: this.program(TABLE_VS, TABLE_FS),
      paper: this.program(COVER_VS, PAPER_FS), wear: this.program(COVER_VS, WEAR_FS), wood: this.program(COVER_VS, WOOD_FS),
    };
    for (const name of ['shade', 'shape'] as const) { this.hold(name); this.sampling(name === 'shade' ? gl.LINEAR : gl.NEAREST, gl.CLAMP_TO_EDGE); }
    const uv: number[] = [], index: number[] = [];
    for (let j = 0; j <= STEPS; j++) for (let q = 0; q <= COLUMNS; q++) {
      uv.push(q / COLUMNS, j / STEPS);
      if (j < STEPS && q < COLUMNS) { const a = j * (COLUMNS + 1) + q, b = a + COLUMNS + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
    }
    this.roll = this.mesh(uv, index);
    this.table = this.mesh([-1, 1, 1, 1, -1, -1, 1, -1], [0, 2, 1, 1, 2, 3]);
  }

  /** Makes the paper and the wood, in small steps: the page itself is loading at the same time. */
  async prepare() {
    const { gl } = this, small = innerWidth <= 760, px = small || devicePixelRatio <= 1 ? 1024 : 2048;
    const fibre = await fibres(px);
    await this.translated();
    this.print('fibre', fibre, gl.REPEAT);
    this.bake('paper', px, px);
    this.bake('wood', 2048, Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), small ? 2048 : 4096));
  }

  /** Prints the page that is ready underneath on the sheet, as soon as the paper is made, and has the first picture ready. */
  async lay(sheet: Sheet, made: Promise<void>) {
    const { gl } = this, { W, SW, SH } = sheet;
    this.sheet = sheet;
    this.resize();
    const most = Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE)), res = Math.min(this.canvas.width / W, most / SW, most / SH);
    const [front] = await Promise.all([frontOfSheet(sheet, res), made]);
    this.print('front', front);
    this.print('back', backOfRoll(sheet, res));
    const w = Math.round(Math.min(1024, SW));
    this.bake('wear', w, Math.round((w * SH) / SW), { size: [SW, SH] }, gl.CLAMP_TO_EDGE);
    await this.warm();
  }

  resize() {
    const { W, H } = this.sheet, res = Math.min(devicePixelRatio || 1, 2) * this.sharpness;
    this.canvas.width = Math.round(W * res); this.canvas.height = Math.round(H * res);
  }

  /** Draws the opening as it is after so many seconds. */
  draw(seconds: number) {
    const { gl, sheet: { SW, SH, H, narrow }, programs: p } = this;
    const now = moment(seconds, H, SH, narrow), touch = SH / 2 - SH * (1 - ROLL.tail) * now.s; // where the roll touches the floor
    bend(this.sheet, now);
    this.hold('shape'); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, (SLICES + 1) * 2, STEPS + 1, 0, gl.RGBA, gl.FLOAT, shape);
    const reach = shadows(SH, now);
    this.hold('shade'); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, SPOTS, 1, 0, gl.RGBA, gl.FLOAT, shade);
    const radius = Math.sqrt((SH * ROLL.inner) ** 2 + Math.min(SH, SH / 2 + touch) * SH * (ROLL.outer ** 2 - ROLL.inner ** 2));
    const values: Values = {
      eye: this.look(now.camera), size: [SW, SH], unit: SH / still(narrow), reach, lamp: [SH * (narrow ? -0.03 : -0.1), SH * 0.2], mood: now.mood, worn: now.worn, skew: now.skew, flat_: SH / 2 - touch,
      tube: [touch, radius, Math.min(1, Math.max(0, now.curl * 1.5 - 0.5))],
      lying: [-SW / 2, now.curl > 0.02 ? touch : -SH / 2, SW / 2, SH / 2], raised: 4 + now.lift * SH * 0.6, wide: Math.max(SW, SH) * 5,
    };
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.clearColor(0.15, 0.1, 0.08, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.colorMask(false, false, false, false); this.paint(this.roll, p.depth, values); gl.colorMask(true, true, true, true);
    this.paint(this.roll, p.sheet, values);
    this.paint(this.table, p.table, values); // the floor last: most of it is covered
  }

  /** Draws the first picture until the graphics card has everything at hand. A slow card gets a softer picture from the start. */
  private async warm() {
    let took = Infinity;
    for (let i = 0; i < 3; i++) {
      const from = performance.now();
      this.draw(0);
      await this.drawn();
      if (i) took = Math.min(took, performance.now() - from);
    }
    if (took > 30) { this.sharpness = Math.max(0.5, Math.sqrt(20 / took)); this.resize(); this.draw(0); }
  }

  /** Gives the graphics card its memory back. */
  end() { this.gl.getExtension('WEBGL_lose_context')?.loseContext(); }

  /** Looks at (0, y) from `far` times the height at which the window is filled exactly; 0 tilt is straight down. Returns where the camera is. */
  private look({ y, far, tilt, turn }: { y: number; far: number; tilt: number; turn: number }) {
    const { W, H } = this.sheet, f = 1 / Math.tan(LENS / 2), full = (H / 2) * f, d = full * far, near = full * 0.04, end = full * 8;
    const ct = Math.cos(tilt * rad), st = Math.sin(tilt * rad), cr = Math.cos(turn * rad), sr = Math.sin(turn * rad);
    const R = [cr, sr, 0], U = [-sr * ct, cr * ct, st], B = [sr * st, -cr * st, ct]; // right, up, towards the camera
    const eye = [B[0] * d, y + B[1] * d, B[2] * d], from = (v: number[]) => -(v[0] * eye[0] + v[1] * eye[1] + v[2] * eye[2]);
    const sx = (f * H) / W, c = (end + near) / (near - end), e = (2 * end * near) / (near - end);
    this.view.set([0, 1, 2].flatMap((i) => [R[i] * sx, U[i] * f, B[i] * c, -B[i]]));
    this.view.set([from(R) * sx, from(U) * f, from(B) * c + e, -from(B)], 12);
    return eye;
  }

  // ------------------------------------------------------------ WebGL chores

  /** Hands a program to the graphics card, which translates it in the background: on a first visit that can take seconds. */
  private program(vertex: string, fragment: string): Program {
    const { gl } = this, p = gl.createProgram()!;
    for (const [type, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, text); gl.compileShader(shader); gl.attachShader(p, shader);
    }
    gl.linkProgram(p);
    return { p, at: {} };
  }

  /** Waits for all programs without holding up the page. Asking for one that is not ready would. */
  private async translated() {
    const { gl } = this, side = gl.getExtension('KHR_parallel_shader_compile'), all = Object.values(this.programs);
    while (side && !all.every(({ p }) => gl.getProgramParameter(p, side.COMPLETION_STATUS_KHR))) await pause(10);
    for (const { p, at } of all) {
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`The opening cannot be drawn here: ${gl.getProgramInfoLog(p)}`);
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
        const { name, type } = gl.getActiveUniform(p, i)!;
        at[name] = { type, place: gl.getUniformLocation(p, name)! };
      }
    }
  }

  /** Waits until the graphics card has done all that was asked so far. */
  private async drawn() {
    const { gl } = this, mark = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)!;
    gl.flush();
    while (gl.clientWaitSync(mark, 0, 0) === gl.TIMEOUT_EXPIRED) await pause(1);
    gl.deleteSync(mark);
  }

  private mesh(points: number[], index: number[]): Mesh {
    const { gl } = this, vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(index), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, count: index.length };
  }

  /** Makes a picture the current one, in its own slot. */
  private hold(name: Picture) {
    const { gl } = this;
    this.pictures[name] ??= gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE0 + SLOT[name]); gl.bindTexture(gl.TEXTURE_2D, this.pictures[name]);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  }

  private sampling(small: number, edge: number, slant = 0) {
    const { gl } = this, more = slant && gl.getExtension('EXT_texture_filter_anisotropic');
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, small); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, small === gl.NEAREST ? gl.NEAREST : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, edge); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, edge);
    if (more) gl.texParameterf(gl.TEXTURE_2D, more.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(slant, gl.getParameter(more.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  }

  private print(name: Picture, source: HTMLCanvasElement, edge: number = this.gl.CLAMP_TO_EDGE) {
    const { gl } = this;
    this.hold(name);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); gl.generateMipmap(gl.TEXTURE_2D);
    this.sampling(gl.LINEAR_MIPMAP_LINEAR, edge, 16);
  }

  /** Lets the graphics card draw a picture once, with the program of the same name. */
  private bake(name: 'paper' | 'wear' | 'wood', w: number, h: number, values: Values = {}, edge: number = this.gl.REPEAT) {
    const { gl } = this, frame = gl.createFramebuffer();
    this.hold(name);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.pictures[name], 0);
    gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST);
    this.use(this.programs[name], values);
    gl.bindVertexArray(null); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(frame);
    this.hold(name); gl.generateMipmap(gl.TEXTURE_2D);
    this.sampling(gl.LINEAR_MIPMAP_LINEAR, edge, name === 'wood' ? 8 : 4);
  }

  private use({ p, at }: Program, values: Values) {
    const { gl } = this;
    gl.useProgram(p);
    for (const [name, { type, place }] of Object.entries(at)) {
      const v = values[name] as number[];
      if (name in SLOT) gl.uniform1i(place, SLOT[name as Picture]);
      else if (type === gl.FLOAT_MAT4) gl.uniformMatrix4fv(place, false, this.view);
      else if (type === gl.FLOAT) gl.uniform1f(place, values[name] as number);
      else if (type === gl.FLOAT_VEC2) gl.uniform2fv(place, v);
      else if (type === gl.FLOAT_VEC3) gl.uniform3fv(place, v);
      else gl.uniform4fv(place, v);
    }
  }

  private paint({ vao, count }: Mesh, program: Program, values: Values) {
    const { gl } = this;
    this.use(program, values);
    gl.bindVertexArray(vao); gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
  }
}
