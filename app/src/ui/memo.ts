import { Component, h, type ComponentType, type VNode } from 'preact';

/** Skips a redraw when every prop is the same value as before. */
export function memo<P extends object>(Inner: ComponentType<P>): ComponentType<P> {
  return class extends Component<P> {
    shouldComponentUpdate(next: P) {
      const now = this.props as Record<string, unknown>, then = next as Record<string, unknown>;
      return Object.keys(then).some((k) => now[k] !== then[k]);
    }
    render(): VNode { return h(Inner as ComponentType<object>, this.props as object); }
  };
}
