

const element1 = React.createElement("h1",{id:"sachin" , className:"kaintura" , style:{backgroundColor:"blue" , fontSize:"30px"}},"Hello Coder Army");
const element2 = React.createElement("h1",{id:"sachin" , className:"kaintura" , style:{backgroundColor:"blue" , fontSize:"30px"}},"sab thik he");

// ReactDOM.render(element, document.getElementById("root"));
const div1 = React.createElement('div',{},[element1,element2]);
const Reactroot = ReactDOM.createRoot(document.getElementById('root'));

Reactroot.render(div1);

