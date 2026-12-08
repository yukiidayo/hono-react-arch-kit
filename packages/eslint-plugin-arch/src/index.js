import apiNoDomainDependsInfra from './rules/api-no-domain-depends-infra.js';
import apiNoApplicationDependsInfraImpl from './rules/api-no-application-depends-infra-impl.js';
import apiNoDtoInRepository from './rules/api-no-dto-in-repository.js';
import apiControllerOnlyValid from './rules/api-controller-only-valid.js';
import apiNoStringErrorMatch from './rules/api-no-string-error-match.js';
import apiNoDirectDbInPresentation from './rules/api-no-direct-db-in-presentation.js';
import webNoPagesDirectHttpDto from './rules/web-no-pages-direct-http-dto.js';
import webNoHooksDirectHttp from './rules/web-no-hooks-direct-http.js';
import webNoModelReactImport from './rules/web-no-model-react-import.js';
import webNoCrossFeatureDeepImport from './rules/web-no-cross-feature-deep-import.js';
import webNoRoutesLogic from './rules/web-no-routes-logic.js';
import webComponentsTsxOnly from './rules/web-components-tsx-only.js';
import webNoDirectMockInPage from './rules/web-no-direct-mock-in-page.js';
import webNoUiDependsFeature from './rules/web-no-ui-depends-feature.js';
import webNoAppHooks from './rules/web-no-app-hooks.js';
import webNoAppTypes from './rules/web-no-app-types.js';
import webNoAppUtils from './rules/web-no-app-utils.js';
import webNoLibBloat from './rules/web-no-lib-bloat.js';
import webNoConfigBloat from './rules/web-no-config-bloat.js';
import commonNoDeepRelative from './rules/common-no-deep-relative.js';
import commonRequireImportType from './rules/common-require-import-type.js';

export const rules = {
  'api-no-domain-depends-infra': apiNoDomainDependsInfra,
  'api-no-application-depends-infra-impl': apiNoApplicationDependsInfraImpl,
  'api-no-dto-in-repository': apiNoDtoInRepository,
  'api-controller-only-valid': apiControllerOnlyValid,
  'api-no-string-error-match': apiNoStringErrorMatch,
  'api-no-direct-db-in-presentation': apiNoDirectDbInPresentation,
  'web-no-pages-direct-http-dto': webNoPagesDirectHttpDto,
  'web-no-hooks-direct-http': webNoHooksDirectHttp,
  'web-no-model-react-import': webNoModelReactImport,
  'web-no-cross-feature-deep-import': webNoCrossFeatureDeepImport,
  'web-no-routes-logic': webNoRoutesLogic,
  'web-components-tsx-only': webComponentsTsxOnly,
  'web-no-direct-mock-in-page': webNoDirectMockInPage,
  'web-no-ui-depends-feature': webNoUiDependsFeature,
  'web-no-app-hooks': webNoAppHooks,
  'web-no-app-types': webNoAppTypes,
  'web-no-app-utils': webNoAppUtils,
  'web-no-lib-bloat': webNoLibBloat,
  'web-no-config-bloat': webNoConfigBloat,
  'common-no-deep-relative': commonNoDeepRelative,
  'common-require-import-type': commonRequireImportType,
};

export const configs = {
  recommended: {
    plugins: ['arch'],
    rules: {
      'arch/api-no-domain-depends-infra': 'error',
      'arch/api-no-application-depends-infra-impl': 'error',
      'arch/api-no-dto-in-repository': 'error',
      'arch/api-controller-only-valid': 'error',
      'arch/api-no-string-error-match': 'error',
      'arch/api-no-direct-db-in-presentation': 'error',
      'arch/web-no-pages-direct-http-dto': 'error',
      'arch/web-no-hooks-direct-http': 'error',
      'arch/web-no-model-react-import': 'error',
      'arch/web-no-cross-feature-deep-import': 'error',
      'arch/web-no-routes-logic': 'error',
      'arch/web-components-tsx-only': 'error',
      'arch/web-no-direct-mock-in-page': 'error',
      'arch/web-no-ui-depends-feature': 'error',
      'arch/web-no-app-hooks': 'error',
      'arch/web-no-app-types': 'error',
      'arch/web-no-app-utils': 'error',
      'arch/web-no-lib-bloat': 'error',
      'arch/web-no-config-bloat': 'error',
      'arch/common-no-deep-relative': 'error',
      'arch/common-require-import-type': 'error',
    },
  },
};

export default { rules, configs };
