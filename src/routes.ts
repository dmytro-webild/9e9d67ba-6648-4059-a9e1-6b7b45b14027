export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Welcome', pageFile: 'AfterSignUpPage' },
  { path: '/after-signup', label: 'Welcome', pageFile: 'AfterSignUpPage' },
];

