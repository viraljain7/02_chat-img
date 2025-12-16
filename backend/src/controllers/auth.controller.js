const signup=(_,res)=>{
    res.send('signup API AUTH Server is running!');

}
const login=(_,res)=>{
    res.send('login API AUTH Server is running!');
    
}
const logout=(_,res)=>{
    res.send('logout API AUTH Server is running!');
    
}

export {signup,login,logout}