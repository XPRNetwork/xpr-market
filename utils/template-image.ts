type TemplateMediaData = { [key: string]: unknown } | null | undefined;

// Attribute names that hold a template's image CID, in priority order.
// 'image' is the default schema used by this market; collections created
// with other tools may name it 'img' instead.
const IMAGE_KEYS = ['image', 'img'];

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

export const getTemplateImage = (
  data: TemplateMediaData
): string | undefined => {
  if (!data) {
    return undefined;
  }

  const key = IMAGE_KEYS.find((imageKey) => isNonEmptyString(data[imageKey]));

  return key ? (data[key] as string) : undefined;
};
