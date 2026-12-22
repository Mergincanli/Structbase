# Commons check by search (Runs 6 and 7)

Why this way: the container and the page reader cannot open Wikimedia Commons, and the desktop app's browser is offline. **WebSearch limited to Commons does return the exact titles of real Commons pages**, so a category that comes back in the results exists. Never write a category name that did not come back in a result.

For each example on your list:

1. One search: `mode` "standard", `allowed_domains` ["commons.wikimedia.org"], query = the building's name in the local language, street, town, and the words "category Wikimedia Commons". One second search only if the first gave nothing usable and the building is well known. Stay inside your allowance; examples in one town can share a search.
2. Choose, in this order: (a) the building's own category; (b) a category for its street, square, estate or complex; (c) a category for its building type or style in that town (for example "Art Nouveau architecture in Milan"); (d) if there is no category at all, a single `File:` page whose title plainly names this building. Commons names eastern buildings in several ways: in English ("Rusakov Workers' Club"), transliterated ("Dom Kushnareva"), by address ("Kamennoostrovsky Prospekt 1-3"), or with the monument number of the Ukrainian and Romanian lists; a second search may use the local script. Check the town in the title: many names repeat (there are several "Plaza Mayor" and "Casa Galimberti"). If in doubt, leave it out.
3. Copy the URL and the title exactly from the result. Do not "correct" them, and do not try to open the page. One exception: if the address ends in a language setting such as `?uselang=de`, leave that part out.
4. If nothing fits, write the honest line below. That is a good answer.

## Output format (a script reads it, so keep it exact)

~~~
## <CODE> <style name>

- **<example exactly as on the work list, after the bar>**
  - Commons: [Commons: <title without "Category:">](<url>) (<what it is>)
~~~

`<what it is>` is one of: `category` · `category for the whole street` (or square, estate, complex, village, town) · `category for the type in <town>` · `single file`. Two links at most, joined with ` · `, the building's own first. The line for nothing found:

`  - Commons: none found by search. Look up yourself: search Wikimedia Commons for "<name, town>".`

Then a section `## Notes from the check` (doubtful matches, names Commons uses that differ from ours, old photographs you noticed in result titles with their year), and `## LINK LOG — OPENED` listing every Commons URL you used, one per line, under the sentence: "Titles returned by a search of Commons on 22 December 2026. The pages were not opened and no photograph was looked at."

Copyright: titles and URLs only; no captions. No git, no other files, no other agents. Reply in under 120 words: how many examples got their own category, a wider category, a single file, nothing; and any doubtful match.
