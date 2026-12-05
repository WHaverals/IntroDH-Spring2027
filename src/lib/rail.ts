// The index in the right margin (screens ≥ 1200px; .rail in global.css) underlines the entry the
// reader is on (.here): the section just chosen, held until the reader scrolls away from it, and
// otherwise the section whose top last passed a line a third of the way down the window (at the
// end of the page, the last section, which may never reach that line). Below 1200px the index
// is a line at the top of the page and marks nothing. Used by the schedule and resources pages;
// onHere, if given, hears every change of the entry the reader is on (the schedule opens that
// week into its sessions).

export const wide = matchMedia('(width >= 1200px)');

export function followRail(sections: HTMLElement[], index: Element | null, onHere?: (section?: HTMLElement) => void) {
  const links = new Map(sections.map((s) => [s, index?.querySelector<HTMLElement>(`a[href="#${CSS.escape(s.id)}"]`)]));
  let here: HTMLElement | undefined;
  let held: { section: HTMLElement; y: number } | undefined;

  const mark = (section?: HTMLElement) => {
    if (section === here) return;
    if (here) links.get(here)?.classList.remove('here');
    here = section;
    if (section) links.get(section)?.classList.add('here');
    onHere?.(section);
  };

  const hold = (section?: HTMLElement) => {
    if (!section || !wide.matches) return;
    held = { section, y: scrollY };
    mark(section);
  };

  const spy = () => {
    if (!wide.matches) return mark();
    if (held && Math.abs(scrollY - held.y) < 2) return mark(held.section);
    held = undefined;
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    mark(end ? sections.at(-1) : (sections.findLast((s) => s.getBoundingClientRect().top <= innerHeight / 3) ?? sections[0]));
  };

  let frame = 0;
  addEventListener('scroll', () => (frame ||= requestAnimationFrame(() => ((frame = 0), spy()))), { passive: true });
  addEventListener('resize', spy);
  wide.addEventListener('change', spy);

  // A click on an entry runs the page's own jump (go), then holds that section. The browser's
  // jump is replaced so the hold starts where the scroll ends; the address still changes.
  const onPick = (go: (section: HTMLElement) => void) =>
    links.forEach((a, section) =>
      a?.addEventListener('click', (e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        if (location.hash !== `#${section.id}`) history.pushState(null, '', `#${section.id}`);
        go(section);
        hold(section);
      }),
    );

  // Forget the held entry and mark by position (a page reloaded part-way down).
  const release = () => {
    held = undefined;
    spy();
  };

  return { hold, spy, release, onPick };
}
