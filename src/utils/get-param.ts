export function getParam(
  param: string | string[] | undefined,
  name = "param"
): string {
  if (!param) {
    throw new Error(`Missing parameter: ${name}`);
  }

  return Array.isArray(param) ? param[0] : param;
}
