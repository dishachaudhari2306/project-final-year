const FRONTEND_CEO_EMAILS = new Set([
  'gauravdhikale18@gmail.com',
  'gauravdhikale23@gmail.com',
]);

export const isFrontendCEOEmail = (email) =>
  FRONTEND_CEO_EMAILS.has(String(email || '').trim().toLowerCase());

export const requireCEORole = (role) => {
  if ((role || '').toUpperCase() !== 'CEO') {
    throw new Error('Access Denied – Insufficient Privileges');
  }

  return true;
};

export const isCEORole = (role) => {
  try {
    requireCEORole(role);
    return true;
  } catch {
    return false;
  }
};
