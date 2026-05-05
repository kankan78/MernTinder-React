const debounce = (fn,time=0) => {
    let timer = null;
    return (...args)=>{
        if(timer) clearTimeout(timer);
        timer = setTimeout(()=>{
            fn.call(this, ...args)
        },time)
    }
}

export default debounce