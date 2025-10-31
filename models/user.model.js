const mongoose=require('mongoose')
const userSchema = new mongoose.Schema(
	{

		username : {
			type:String,
			required:true,
			unique:true,
			trim:true,
			minlength:[3,'username must be at least 3 characters long']


		},
		email: {type:String,
			unique:true,
			trim:true

		},
		password: {type:String
		},
		

	}


)


const user = mongoose.model('user',userSchema)

module.exports=user;
