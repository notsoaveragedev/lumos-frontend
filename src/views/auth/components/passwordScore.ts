/** 0 = too short, 1 weak, 2 fair, 3 good, 4 strong. */
export const scorePassword = (pw: string) => {
  if (pw.length < 8) return 0;
  let score = 1;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
};
