const Joi = require("joi");

const userProfileSchema = Joi.object({
    profileid: Joi.string().required(),
    userid: Joi.string().required(),
    qualification :  Joi.string().required(),
    aadhar: Joi.string().pattern(/^[0-9]{12}$/).required().messages({
        'string.pattern.base': 'Aadhar must be exactly 12 digits',
        'any.required': 'Aadhar is required'
    }),
    aadhar_profile_photo: Joi.string().pattern(/\.(jpg|png)$/i).optional().messages({
        'string.pattern.base': 'Aadhar photo must be jpg or png'
    }),
    qualification_photo: Joi.string().pattern(/\.(jpg|png)$/i).optional().messages({
        'string.pattern.base': 'Qualification photo must be jpg or png'
    }),
    pan_no: Joi.string().pattern(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/).required().messages({
        'string.pattern.base': 'PAN number is invalid',
        'any.required': 'PAN number is required'
    }),
    mobile_no: Joi.string().pattern(/^[0-9]{10}$/).required().messages({
        'string.pattern.base': 'Mobile number must be 10 digits',
        'any.required': 'Mobile number is required'
    }),
    address :  Joi.string().required(),
    state :  Joi.string().required(),
    city :  Joi.string().required(),
    pincode: Joi.string().pattern(/^[0-9]{6}$/).required().messages({
        'string.pattern.base': 'Pincode must be exactly 6 digits',
        'any.required': 'Pincode is required'
    }),
    
     
})

const validateSchema = (req, res,next) => {
    const {error} = userProfileSchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    // return res.send("added successfully......");
    next()
}

module.exports = validateSchema;