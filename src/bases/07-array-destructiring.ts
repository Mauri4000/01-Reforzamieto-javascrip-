const characterNames = ['Goku', 'Vegeta', 'Trunks'];

const [, ,trunks] = characterNames;

console.log({trunks});


const returnsArrayFn = () => {
    return ['ABC', 123] as const; 
};

const[letter, numbers] = returnsArrayFn();

console.log(letter, numbers);


// TAREA
const useState = (name:string) => {
    return [name, (newName: string) => {
        console.log(newName);
    }] as const;
};

const [name, setName] = useState('Goku');
console.log(name);
setName('Vegeta');
