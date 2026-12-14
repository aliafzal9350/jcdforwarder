const projectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim();

export const CLARITY_PROJECT_ID = projectId && /^[a-z0-9]+$/i.test(projectId)
  ? projectId
  : undefined;
