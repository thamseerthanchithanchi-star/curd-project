const notesModel =require("../Model/notes");


const createNotes = async(req,res)=>{
    const body =req.body;

    try {
        //checks if message is empty
     if (body.message === "" || body.message ==="") {
       return res.status(404).json({ message: "message or title shouldn't be empty"})
     }
     const saveData = await notesModel.create({
        title: body.title,
        message: body.message,
        category: body.category
     })
    return res.status(200).json({ message:"notes saved successfully",
      data: saveData})
     }catch (error) {
   return res.status(500).json({ message: 'server error'})
}

}
const getAllNotes = async(req,res)=>{
    try{ 
        // find() : if want to fetch all the data
        const notes =await notesModel.find()
      return res.json(notes)
    } catch (error){
      return  res.status(500).json({message:'error fetching the notes', error})
    }
    
}
const updatedNotes = async(req,res)=>{
    try{
        // htttp://localhost:8000/api/updateNotes/53263273
        const updated = await notesModel.findByIdAndUpdate(req.params.id, //which document to update
            req.body, //the new data to update
            {new: true} // return the updated document instead of the old one
        )
        if (!updated) {
            res.status(404).json({message: 'notes not found'})
        }
        res.status(200).json({message: 'updated successfully',data: updated})

    } catch (error){
        res.status(500).json({message: 'error updating note',error})
    }

}
const delteNotes = async(req,res)=>{

    try{
        const deleted = await notesModel.findByIdAndDelete(req.params.id)

        if (!deleted) {
            res.status(404).json({ message: 'notes not found'})
        }
        res.status(200).json({ message: 'notes deleted successfully' })
    } catch (error) {
        res.status(500).json({ message: 'error deleting notes', error })
    }
    
}
 
module.exports ={
    createNotes,
    getAllNotes,
    updatedNotes,
    delteNotes 
}