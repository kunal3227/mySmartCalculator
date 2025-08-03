export function logic(data, newClick,setdata){
    if (newClick == "C"){
        setdata("0")
    }
    if(newClick == "="){
        if(data.includes('X')){
            const pResult = data.replace(/X/g,"*")
            const result = eval(pResult)
            setdata(result)
        }
        const result = eval(data)
        setdata(result)
    }
    if(newClick == "<<"){
        const newData = data.slice(0,-1);
        if(newData.length == '0'){
            setdata('0')
        }
        else{setdata(newData)}
    }
}