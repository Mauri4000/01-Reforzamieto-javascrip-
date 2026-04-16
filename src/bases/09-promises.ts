
const myPromise = new Promise( (resolve, reject) => {
    setTimeout( () => {
        //! yo quiero mi dinero
        //resolve(100);
        reject('Mi amigo se perdio');
    }, 2000);
})

myPromise.then((myMoney) =>  {
    console.log(`Tengo mi dinero ${myMoney}`);
}).catch( reason => {
    console.warn(reason);
}). finally( () => {
    console.log('A seguir con mi vida');
})