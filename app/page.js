'use client';
import React, {useState, useEffect} from "react"
import { collection, addDoc, getDoc, querySnapshot, onSnapshot ,query, deleteDoc,doc } from "firebase/firestore"; 
import {db} from './firebase'


export default function Home() {

  const[items, setItems] =useState([
  ]);

    const[newItem, setNewItem] = useState({name:'', price: ''});
    const[total, settotal] =useState(5);
    
    const addItem = async (e) =>{
      e.preventDefault();
      if(newItem.name !== '' && newItem.price !== '') {
        await addDoc(collection(db, 'items'), {
          name:newItem.name.trim(),
          price:newItem.price,
        });
      }
    };
    
    useEffect(() => {
      const q = query(collection(db,'items'))
      const unsubscribe = onSnapshot(q,(querySnapshot) => {
        let itemsArray = []

        querySnapshot.forEach((doc) => {
          itemsArray.push({...doc.data(), id: doc.id})
        });
        setItems(itemsArray);

        const calculateTotal = () => {
          const totalPrice = itemsArray.reduce((sum, item ) => sum + parseFloat(item.price),0)
          settotal(totalPrice)
        }
        calculateTotal()
        return() => unsubscribe();
      });
    },[]);

    const deleteItem = async (id) =>{
      await deleteDoc(doc(db, 'items', id));
    };
    

  return (
    <main className=" flex-col gap-[32px] row-start-2 items-center sm:items-start"> 
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <div className="flex flex-col items-center">
          <h1 className="text-4xl text-center leading-none">Expense Tracker</h1>
          <h2 className="text-lg text-center mt-1">made by peji</h2>
            </div>
        <div className='bg-slate-800 p-4 rounded-lg'>
         <form className='grid grid-cols-6 item-center text-black'>
            <input 
              value = {newItem.name}
              onChange={(e) => setNewItem({...newItem, name: e.target.value})}
              className='col-span-3 p-3 border text-white' 
              type="text" 
              placeholder='Enter Item'
             />
            <input 
              value={newItem.price}
              onChange={(e) => setNewItem({...newItem, price: e.target.value})}
              className='col-span-2 p-2 border mx-3 text-white' 
              type="number" 
              placeholder='Enter $'
            />
            <button onClick = {addItem}
            className='text-white bg-slate-950 hover:bg-slate-900 pd-4 text-xl;'type="submit"> + </button>
          </form>
          <ul>
            {items.map((item, id)=> (
                <li key={id} className='my-4 w-full flex justify-between bg-slate-950'>
                  <div className='p-4 w-full flex justify-between'>
                    <span className='capitalized'>{item.name}</span>
                    <span>{item.price}</span>
                  </div>
                  <button onClick={() => deleteItem(item.id)} className='ml-8 p-4 border-l-2 border-slate-900 hover:bg-slate-900 w-16'> X </button>
                </li>
            ))}
          </ul>

          {items.length <1 ? (''): (
            <div className='flex justify-between p-3'>
              <span>Total</span>
              <span>${total}</span>
            </div>
          )}

        </div>
      </div>
     </main>
  )     
  }
