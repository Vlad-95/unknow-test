export const createResultContainer = (
  result: any,
  error: any,
  response: any
) => ({
  success: !error,
  error,
  result,
  response,
});

export const createSuccessResult = (result: any, response: any) =>
  createResultContainer(result, null, response);

export const createErrorResult = (error: any, response: any) =>
  createResultContainer(null, error, response);
