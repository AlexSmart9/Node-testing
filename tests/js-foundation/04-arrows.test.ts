import { getUserById } from "../../src/js-foundation/04-arrows";

describe('ja-foundation/04-arrows.ts', () => {

    test('getUserById should return an error if user does not exist', (done) => {

        const id = 10;

        getUserById( id, (err, user) => {

            expect( err ).toBe(`User not found with id ${id}`);
            expect( user ).toBeUndefined();

            done();

        });
    });

    test('getUserById should return an user', (done) => {

        const id = 1;

        getUserById( id, (err, user) => {

            expect( user ).toBeDefined();
            expect( user!.name ).toBe('John Doe');
            expect( user!.id).toBe(id);
            expect( err ).toBeUndefined();
            expect( user ).toEqual({
            id: 1,
            name: 'John Doe',
            });

            done();
        });
    });
});

