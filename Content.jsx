import React, { useState } from "react";
import Shop from "./Shop";
import { FaTrashCan } from "react-icons/fa6";
import {FaEdit} from "react-icons/fa";
import {CiSaveDown2} from "react-icons/ci";
import {IoMdAddCircle} from "react-icons/io";

const Content = () => {
  let [items, setItem] = useState([
    { id: 1, label: "html & css", checked: true },
    { id: 2, label: "Javascript", checked: true },
    { id: 3, label: "React js", checked: false },
  ]);

  let[newitem,setNewItem]=useState("");
  let[isediting,setIsediting]=useState(false);
  let[neweleid,setNewEleid]=useState(null);

  let handlechecked=(id)=>{
     let newlistitems=items.map((item)=>{ 
         return item.id === id ? {...item,checked: !item.checked}:item;
        });

     setItem(newlistitems);
  };

  let handleaddorsave=()=>{
    if(isediting){
      let newitemlist=items.map((item)=>{
        return item.id===neweleid ? {...item,label:newitem}:item
      })
      setItem(newitemlist)
      setIsediting(false)
      setNewItem("")
      setNewEleid(null)
    }
    else{
      setItem([...items,{id:items.length+1,label:newitem,checked:false}])
    setNewItem("")
    }
  }

  let handleUpdate=(id)=>{
    let newbaritem=items.find(item=>item.id===id)
    setNewItem(newbaritem.label)
    setIsediting(true);
    setNewEleid(id);

  }

  let handledelete=(id)=>{
    let newitem=items.filter(item=>item.id!=id).map((item,index)=>{
      return{...item,id:index+1};
    })
    setItem(newitem);
  }

  return (
    <main>
      <div>
        <input 
        type="text" 
        value={newitem}
        placeholder="enter new item"
        onChange={(e)=>{ setNewItem(e.target.value);
        }}
        />
        <button onClick={handleaddorsave}> {isediting?<CiSaveDown2 color="green"/> :<IoMdAddCircle color="blue"/> }</button>
      </div>
      {/* <Shop/> */}
      <ul>
        {items.map((item) => {
          return (
            <li key={item.id} className="iteming">
              <input type="checkbox" checked={item.checked} onChange={()=>handlechecked(item.id)}/>
              <label>{item.label}</label>
              <FaEdit id="edit" role="button" tabIndex={0} onClick={()=>handleUpdate(item.id)}/>
              <FaTrashCan id="delete" role="button" tabIndex={0} onClick={()=>handledelete(item.id)}/>
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default Content;

