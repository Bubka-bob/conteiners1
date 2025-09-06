import { ErrorRepository } from '../../index';

describe('ErrorRepository', () => {
    let repo;
    
    beforeEach(() => {

        repo = new ErrorRepository([
            { code: 1001, message: 'User not found' },
            { code: 1002, message: 'Invalid password' },
            { code: 1003, message: 'Email is invalid' },
        ]);
    });

    test('should correctly initialize the instance with provided errors', () => {
        expect(repo.translate(1001)).toBe('User not found');
        expect(repo.translate(1002)).toBe('Invalid password');
        expect(repo.translate(1003)).toBe('Email is invalid');
    });

    test('should return correct message for existing error codes', () => {
        expect(repo.translate(1001)).toBe('User not found');
        expect(repo.translate(1002)).toBe('Invalid password');
    });

    test('should return "Unknown error" for non-existing error codes', () => {
        expect(repo.translate(1004)).toBe('Unknown error');
        expect(repo.translate(-1)).toBe('Unknown error');
    });

    test('constructor should handle empty list of errors gracefully', () => {
        const emptyRepo = new ErrorRepository([]);
        expect(emptyRepo.translate(1001)).toBe('Unknown error');
    });
});