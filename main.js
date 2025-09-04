// // String Manipulation Functions

//     // Inverser une chaîne : écrivez une fonction qui inverse une chaîne donnée.


let c = "bonjour tout le monde j'espere que vous allez bien"


function reverse_Chain(string){
    let concatenar = ""
    for(let i=string.length-1;i>-1;i--){
        
        concatenar +=string[i]
    }
    console.log(`chaine de base : ${string} /  chaine inverser ${concatenar}\n`)
}
reverse_Chain(c)

//     // Compter les caractères : créez une fonction qui compte le nombre de caractères dans une chaîne.

function character_Counter(string) {
    console.log(`nombres de caracteres ${string.length}\n` ) 
}

character_Counter(c) 

//     // Mettre les mots en majuscule : implémentez une fonction qui met en majuscule la première lettre de chaque mot d'une phrase.

function uppercase_chain(string){
   let a= string.split("")
    for(let i=0;i<string.length;i++){
        if(a[i]==" "){
            a[i+1]=a[i+1].toUpperCase()
            
        }

    }
    console.log(`debut de mots en majuscule :  ${a.join("")}\n\n\n`)
}
uppercase_chain(c)

// Array Functions

    // Rechercher le maximum et le minimum : écrivez des fonctions pour trouver les valeurs maximales et minimales dans un tableau de nombres.
let y = [42, 7, 99, 3, 64, 18, 7, 55, 73, 12]    
        // le maximum

function maximum(array){
    let max= array[0]
    for(let i =0 ;i<array.length; i++){
        
        
        if(max<array[i]){
            max = array[i]
           
        }
    }
     console.log(`Le maximum est : ${max}\n` )

}
maximum(y)

    // le minimum

function minimum(array){
    let min= array[0]
    for(let i =0 ;i<array.length; i++){
        
        
        if(min>array[i]){
            min = array[i]
           
        }
    }
     console.log(`Le minimum est : ${min}\n` )
}
minimum(y)    

    // le maximum et le minimum 

function max_Min(array){
        let new_array = array.sort((a,b) => a - b)
        console.log(`le chiffre le plus grand est :${new_array[0]}   \nle chiffre le plus petit est :${new_array[1]} \n`)
    }
max_Min(y)    


    // Filtrer le tableau : implémentez une fonction qui filtre les éléments d’un tableau en fonction d’une condition donnée.

        //fonction qui reçois un tableau et un nombre a supprimer du tableau

function filtre(array ,number){
    let new_array = array.filter(index => index !== number)
    console.log(`Nouveau tableau :${new_array} sans l'element indiquer \n\n\n` )
}    

filtre(y,12)

// Fonctions mathématiques 

    // Factorielle : Écrivez une fonction pour calculer la factorielle d'un nombre donné. 

function factoriel(number){
    let calcule = number*(number-1)
    console.log(`factorielle de ${number} = ${calcule}\n`)

}
factoriel(5)

    // Vérification des nombres premiers : créez une fonction pour vérifier si un nombre est premier ou non.
function nombre_premier(number){
    
    if(number>1){
        let racine = Math.sqrt(number)
        
        for(let i=2; i<=racine; i++){
            let calcule = number % i
           
            if(calcule == 0 ){
                return console.log(`${number} est : n'est pas un nombre premier \n` )
            }
        }
        
    }
    return console.log(`${number} est : un nombre premier  \n` )}

//Nombre Premier :2, 3, 5, 7, 11, 13, 17, 19, 23 et 29
nombre_premier(1)

    // Suite de Fibonacci : Implémenter une fonction pour générer la suite de Fibonacci jusqu'à un nombre donné de termes. (recherche sur le net)

function Fibonacci(number){
    let tableau = [0,1];
    for(let i=2;i<=number-1;i++){
        let calcule = tableau[i-2]+tableau[i-1]
        tableau.push(calcule)
    }
    console.log(`Les ${number} Premier element de Fibonacci ${tableau}` )
   
}
Fibonacci(20)


