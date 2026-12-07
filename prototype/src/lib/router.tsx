import {
  Children,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import {
  OutletContext,
  ParamsContext,
  RouterContext,
  type RouterLocation,
} from './routerContext';
import { useLocation } from './routerHooks';

function readWindowLocation(): RouterLocation {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  };
}

function matchPath(
  pattern: string,
  pathname: string
): { matched: boolean; params: Record<string, string> } {
  if (pattern === '*') {
    return { matched: true, params: {} };
  }

  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = pathname.split('/').filter(Boolean);

  if (patternParts.length !== pathParts.length) {
    return { matched: false, params: {} };
  }

  const params: Record<string, string> = {};
  for (let i = 0; i < patternParts.length; i += 1) {
    const seg = patternParts[i];
    const actual = pathParts[i];
    if (seg.startsWith(':')) {
      params[seg.slice(1)] = decodeURIComponent(actual);
    } else if (seg !== actual) {
      return { matched: false, params: {} };
    }
  }

  return { matched: true, params };
}

export function BrowserRouter({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<RouterLocation>(readWindowLocation);

  useEffect(() => {
    const handlePopState = () => {
      setLocation(readWindowLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean }) => {
      const url = new URL(to, window.location.origin);
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      if (options?.replace) {
        window.history.replaceState(null, '', nextUrl);
      } else {
        window.history.pushState(null, '', nextUrl);
      }
      setLocation({
        pathname: url.pathname || '/',
        search: url.search || '',
      });
    },
    []
  );

  const value = useMemo(() => ({ location, navigate }), [location, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export interface RouteProps {
  path?: string;
  element: ReactNode;
  children?: ReactNode;
}

export function Route(_props: RouteProps) {
  return null;
}

export function Outlet() {
  return <>{useContext(OutletContext)}</>;
}

export function Routes({ children }: { children: ReactNode }) {
  const router = useContext(RouterContext);
  if (!router) {
    throw new Error('Routes must be used inside BrowserRouter');
  }

  const { pathname } = router.location;
  const topLevelRoutes = Children.toArray(children).filter(
    (child): child is ReactElement<RouteProps> => isValidElement(child)
  );

  for (const route of topLevelRoutes) {
    if (route.props.children) {
      const nestedRoutes = Children.toArray(route.props.children).filter(
        (child): child is ReactElement<RouteProps> => isValidElement(child)
      );

      for (const childRoute of nestedRoutes) {
        const pattern = childRoute.props.path ?? '/';
        const result = matchPath(pattern, pathname);
        if (result.matched) {
          return (
            <ParamsContext.Provider value={result.params}>
              <OutletContext.Provider value={childRoute.props.element}>
                {route.props.element}
              </OutletContext.Provider>
            </ParamsContext.Provider>
          );
        }
      }
    } else if (route.props.path) {
      const result = matchPath(route.props.path, pathname);
      if (result.matched) {
        return (
          <ParamsContext.Provider value={result.params}>
            {route.props.element}
          </ParamsContext.Provider>
        );
      }
    }
  }

  return null;
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

export function Link({ to, onClick, ...rest }: LinkProps) {
  const router = useContext(RouterContext);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    router?.navigate(to);
  };

  return <a href={to} onClick={handleClick} {...rest} />;
}

interface NavLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className'> {
  to: string;
  className?: string | ((props: { isActive: boolean }) => string);
}

export function NavLink({ to, className, ...rest }: NavLinkProps) {
  const { pathname } = useLocation();
  const isActive =
    to === '/'
      ? pathname === '/'
      : pathname === to || pathname.startsWith(`${to}/`);

  const resolvedClassName =
    typeof className === 'function' ? className({ isActive }) : className;

  return (
    <Link
      to={to}
      aria-current={isActive ? 'page' : undefined}
      className={resolvedClassName}
      {...rest}
    />
  );
}
