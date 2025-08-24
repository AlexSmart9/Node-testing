import { getUserById } from '../../src/js-foundation/03-callbacks';

describe('js-foundation/03-callbacks.js', () => {

    test('getUserById should return an error if user does not exist', (done) => {

        const id = 10;

        getUserById( id, ( err, user ) => {

            expect( err ).toBe(`User not found with id ${id}`);
            expect( user ).toBeUndefined();

            done();
        });

    });

    test('getUserById should return an user if it exist', (done) => {

        const id = 1;

        getUserById(id, ( err, user ) => {

            expect( user).toBeDefined();
            expect(user!.name).toBe('John Doe');
            expect(user!.id).toBe(id);
            expect( err ).toBeUndefined();
            expect( user ).toEqual({
            id: 1,
            name: 'John Doe',
            });

            done();
        });
    });

});