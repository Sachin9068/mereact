//create element

// const styles = {fontSize:"30px", backgroundColor:"blue" , fontSize : "30px"}

// const header1 = document.createElement('h1');
// header1.innerHTML = "Hello Sachin";
// header1.style.backgroundColor = "blue";
// header1.style.fontSize = "30px";
// header1.style.color = "white";

// const header2 = document.createElement('h1');
// header2.innerHTML = "How are You";
// header2.style.backgroundColor = "blue";
// header2.style.fontSize = "30px";
// header2.style.color = "white";

// document.getElementById('root').appendChild(header1);
// document.getElementById('root').appendChild(header2);


// const React = {

//       createElement: function(tag,styles,children){
//           const element = document.createElement(tag);

//           if(typeof children === 'object'){
            
//             for(let val of children){
//                 element.append(val);
//             }

//           }

//           else
//           element.innerHTML = children;

//           for(let key in styles){
//             element.style[key] = styles[key]; 
//           }

//           return element;
//       }

// }

// const ReactDom = {
//     render:function(element,root){
//         root.append(element);
//     }
// }

// const header1 = React.createElement('h1',{ backgroundColor:"blue" , fontSize : "30px"},"Hello sachin");
// const header2 = React.createElement('h1',{ backgroundColor:"pink" , fontSize : "30px"},"How are you.")

// const li1 = React.createElement('li',{},"HTML");
// const li2 = React.createElement('li',{},"CSS");
// const li3 = React.createElement('li',{},"Js");


// //unorder list
// const ul = React.createElement('ul',{ backgroundColor:"pink" , fontSize : "30px"},[li1,li2,li3])

// const root = document.getElementById('root');
// ReactDom.render(header1,root);
// ReactDom.render(header2,root);
// ReactDom.render(ul,root);

const element = React.createElement("h1", {}, "Hello Coder Army");

// ReactDOM.render(element, document.getElementById("root"));

const root = ReactDom.createRoot(document.getElementById('root'));

root.render(element);
