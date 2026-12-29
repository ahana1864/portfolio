/** The Contact buttons tell the portrait when they are hovered. */
export const PORTRAIT_EXCITE = 'portrait:excite';

export const setPortraitExcited = (value: boolean) => {
  window.dispatchEvent(new CustomEvent<boolean>(PORTRAIT_EXCITE, { detail: value }));
};
