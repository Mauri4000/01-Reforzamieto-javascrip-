

function greet( name: string): string {
    return `hola ${name}`;
}

const greet2 = (name: string): string =>  `hola ${name}`;

const message = greet('goku');
const message2 = greet2('vegeta');

console.log(message, message2);

interface User {
    uid: string;
    username: string;
}

function getUser(): User { 
    return {
        uid: '123',
        username: 'lechemon',
    };
}

const user = getUser();
console.log(user);

const getUser2 = () => ({
        uid: '123',
        username: 'lechemon',
    });
console.log(getUser2);

const myNumbers: number[] = [1,2,3,4,5];

// myNumbers.forEach(function (value) {
//     console.log({value});
// });
myNumbers.forEach( (value) => {
    console.log({value});
});