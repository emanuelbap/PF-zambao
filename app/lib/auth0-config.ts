import { auth0 } from '@auth0/nextjs-auth0';

const auth0Instance = auth0.withPageRouterAuth0();

export default auth0Instance;
