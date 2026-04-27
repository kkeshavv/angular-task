export{}

function str(name:string , role:string = "user" , gender?:string) {
    return `Name: ${name}, Role: ${role}`;
}

console.log(str("keshav kumar" , "CEO"));