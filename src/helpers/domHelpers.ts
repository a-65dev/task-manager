export const isElemHasScroll = (el: HTMLDivElement): boolean => {
  if (el) {
    const { scrollHeight, clientHeight } = el;
    return scrollHeight > clientHeight;
  }
  return false;
};
