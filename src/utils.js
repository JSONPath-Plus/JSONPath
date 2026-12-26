/**
 * @param {unknown} val
 */
export const toStringTag = (val) => {
    return Object.prototype.toString.call(val).slice(8, -1);
};

/**
 * @param {unknown} a
 * @param {unknown} b
 */
export const hasConstructor = (a, b) => {
    if (a === null || a === undefined) {
        return false;
    }
    const proto = Object.getPrototypeOf(a);
    return Boolean(proto && typeof proto.constructor === 'function') &&
        Function.prototype.toString.call(
            proto.constructor
        ) === Function.prototype.toString.call(
            b
        );
};
