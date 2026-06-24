import Itemlist from "./Itemlist"


const Content = ({items, setItems, handelCheck, handleDelete}) => {
 
        return (
            <main>  
              {items.length ?(
                
                <Itemlist
                  items={items}
                  handelCheck={handelCheck}
                  handleDelete={handleDelete}
                />
              
              ) : 
     
              (
                <p style={{marginTop:'2rem',color:'blue'}}>Your list is emty</p>
              )
        }
              </main>
          )
        }


export default Content 