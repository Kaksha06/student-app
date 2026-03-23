
const searchLogic = async (req,res) => {
    const searchValue = "$Milan^Patel%Male*golden1_kuhlman20@gmail.com[9104183624]Delfinashire";

    let Chararray = ['$','^','%','*','[',']'];
    let users = {
        firstname:[],
        lastname:[],
        gender:[],
        email:[],
        contact:[],
        city:[]
    };
    let start = 0;
    for(let i=0;i<=searchValue.length;i++){
        if(Chararray.includes(searchValue[i]) || i===searchValue.length){
            let str = searchValue.slice(start,i)
            if (str) {
                const prefix = str[0];
                const value = str.slice(1);
                if(prefix==='$') users.firstname.push(value)
                if(prefix==='^') users.lastname.push(value)
                if(prefix==='%') users.gender.push(value)
                if(prefix==='*') users.email.push(value)
                if(prefix==='[') users.contact.push(value)
                if(prefix===']') users.city.push(value)
            }
            start = i;
        }
    }
    
    console.log(users);
    
}
searchLogic()