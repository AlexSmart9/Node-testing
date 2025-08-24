// const getAgePlugin = require('get-age');
export const getAge = (birthdate) => {
    // return getAgePlugin(birthdate);
    return new Date().getFullYear() - new Date(birthdate).getFullYear();
};
//# sourceMappingURL=get-age.plugin.js.map