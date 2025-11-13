const mongoose =require('mongoose')


function Runserver(){
 try {
    mongoose.connect(process.env.MONGO_URL)

    console.log('momngoDB connected')
 } catch (error) {
    console.log('not connected',error)
 }
 


}

module.exports = Runserver;