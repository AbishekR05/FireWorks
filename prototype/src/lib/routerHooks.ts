import { useCallback, useContext, useMemo } from 'react';
import { ParamsContext, RouterContext, type RouterLocation } from './routerContext';

export function useLocation(): RouterLocation {
  const router = useContext(RouterContext);
  if (!router) {
    throw new Error('useLocation must be used inside BrowserRouter');
  }
  return router.location;
}

export function useParams<T extends Record<string, string | undefined>>(): Partial<T> {
  return useContext(ParamsContext) as Partial<T>;
}

export function useSearchParams(): [
  URLSearchParams,
  (
    next: URLSearchParams | Record<string, string>,
    options?: { replace?: boolean }
  ) => void,
] {
  const router = useContext(RouterContext);
  if (!router) {
    throw new Error('useSearchParams must be used inside BrowserRouter');
  }

  const params = useMemo(
    () => new URLSearchParams(router.location.search),
    [router.location.search]
  );

  const setSearchParams = useCallback(
    (
      next: URLSearchParams | Record<string, string>,
      options?: { replace?: boolean }
    ) => {
      const nextParams =
        next instanceof URLSearchParams ? next : new URLSearchParams(next);
      const queryString = nextParams.toString();
      const target = queryString
        ? `${router.location.pathname}?${queryString}`
        : router.location.pathname;
      router.navigate(target, options);
    },
    [router]
  );

  return [params, setSearchParams];
}
