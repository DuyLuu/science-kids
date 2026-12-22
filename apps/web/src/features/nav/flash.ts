// One line carried across a client navigation (never stored): "Đã xoá dữ liệu của bé."
let line: string | undefined;
export const setFlash = (key: string) => void (line = key);
export const readFlash = () => line;
export const clearFlash = () => void (line = undefined);
