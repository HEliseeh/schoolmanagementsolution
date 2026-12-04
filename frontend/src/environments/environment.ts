export const environment = {
  production: false,
  /** Toutes les requetes passent par la passerelle (CDC 6). */
  apiUrl: 'http://localhost:8080/api',
  keycloak: {
    url: 'http://localhost:8180',
    realm: 'school',
    clientId: 'school-frontend',
  },
};
