import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

function CommonForm({ formControls, formData, setFormData, onSubmit, buttonText,isBtnDisabled }) {
  function renderInputsByComponentType(getControlItem) {
    let element = null;
    const value = formData[getControlItem.name] || "";

    switch (getControlItem.componentType) {
      case "input":
        element = (
          <Input
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            id={getControlItem.name}
            type={getControlItem.type}
            value={value}
            autoComplete="off" 
            onChange={(event) =>
              setFormData({
                ...formData,
                [getControlItem.name]: event.target.value,
              })
            }
          />
        );
        break;

      case "select":
        element = (
          <Select
            onValueChange={(value) =>
              setFormData({
                ...formData,
                [getControlItem.name]: value,
              })
            }
            value={value}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder={getControlItem.label} />
            </SelectTrigger>

            <SelectContent>
              {getControlItem.options && getControlItem.options.length > 0
                ? getControlItem.options.map((optionItem) => (
                    <SelectItem key={optionItem.id} value={optionItem.id}>
                      {optionItem.label}
                    </SelectItem>
                  ))
                : null}
            </SelectContent>
          </Select>
        );
        break;

      case "textarea":
        element = (
          <Textarea
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            id={getControlItem.id}
            value={value}
            autoComplete="off" 
            onChange={(event) =>
              setFormData({
                ...formData,
                [getControlItem.name]: event.target.value,
              })
            }
          />
        );
        break;

      default:
        element = (
          <Input
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            id={getControlItem.name}
            type={getControlItem.type}
            value={value}
            autoComplete="off" 
            onChange={(event) =>
              setFormData({
                ...formData,
                [getControlItem.name]: event.target.value,
              })
            }
          />
        );
        break;
    }
    return element;
  }

  return (
    <form onSubmit={onSubmit} autoComplete="off" >
      <div className="flex flex-col gap-3">
        {formControls.map((controlItem, index) => (
          <div key={`${controlItem.name}-${index}`} className="grid w-full gap-1.5">
            <label className="mb-1">{controlItem.label}</label>
            {renderInputsByComponentType(controlItem)}
          </div>
        ))}
      </div>

      <Button disabled={isBtnDisabled} type="submit" className="mt-2 w-full">
        {buttonText || "submit"}
      </Button>
    </form>
  );
}

export default CommonForm;







































































// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Input } from "@/components/ui/input";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";



// function CommonForm ({formControls,formData,setFormData, onSubmit ,buttonText}){
    
//     function renderInputsByComponentType (getControlItem) {
      
//      let element =null ;
//     const value = formData [getControlItem.name ] || ''



//      switch (getControlItem.componentType) {
        
//         case 'input' :
        
//         element = ( <Input
//         name ={getControlItem.name}
//         placeholder ={getControlItem.placeholder}
//         id ={getControlItem.name}
//         type ={ getControlItem.type}
//          value ={value}
//          onChange = {event=> setFormData({
//             ...formData,
//             [getControlItem.name] : event.target.value
//          })}
//                />);
        
//         break ;

//          case "select" :
        
//         element = ( 
//         <Select onValueChange={(value)=>setFormData({
//             ...formData,
//             [getControlItem.name] : value 

//         })}  value ={value} >
//             <SelectTrigger className="w-full">
//                <SelectValue placeholder = {getControlItem.placeholder}/>

//             </SelectTrigger>

//             <SelectContent>
//                {getControlItem.options && getControlItem.options.length > 0 
//                  ?  getControlItem.options.map(optionItem => ( 
//                 <SelectItem key ={optionItem.id} value= {optionItem.id}>   
//                 {optionItem.label}
//                 </SelectItem>  )): null}

//             </SelectContent>
//         </Select>
        
//     );
        
//         break ;

//          case 'textarea' :
        
//         element = ( 
//             <Textarea
//                 name= {getControlItem.name}
//                 placeholder={getControlItem.placeholder}
//                 id = {getControlItem.id}
//                 value ={value}
//                 onChange ={(event)=>
//                 setFormData({
//                     ...formData,
//                     [getControlItem.name]: event.target.value,
//                 })
//                 }
//             />
//         );
        
//         break ;

//         default:
        
//         element = ( <Input
//         name ={getControlItem.name}
//         placeholder ={getControlItem.placeholder}
//         id ={getControlItem.name}
//         type ={ getControlItem.type}
         
//          value ={value}
//          onChange = {event=> setFormData({
//             ...formData,
//             [getControlItem.name] : event.target.value
//          })}
        
         
//                />);
//         break;
//      }
//        return element


//     }
    
    
    
    
//     return (
//         <form onSubmit={onSubmit}>

//         <div className="flex flex-col gap-3 ">
         
//           {formControls.map((controlItem,index) => (
           
//             <div className="grid w-full gap-1.5" key={`${controlItem.name}-${index}`}>
//             <label className="mb-1"> {controlItem.label}</label>
//             {
//                 renderInputsByComponentType(controlItem)
//             }
//             </div>
//           ))}
//        </div>

//         <Button type= "submit" className="mt-2 w-full ">{buttonText || 'submit'}</Button>

//         </form>
//     );
// }
// export default CommonForm


