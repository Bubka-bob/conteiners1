export class ErrorRepository {
    #errors = new Map(); 

    constructor(errors) {
        errors.forEach(({code, message}) => {
            this.#errors.set(code, message);
        });
    }

    translate(code) {
        return this.#errors.get(code) ?? 'Unknown error';
    }
}

