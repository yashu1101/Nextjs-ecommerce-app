import { Address } from "../models/address.model.js";
// ADD ADDRESS CONTROLLER 
export const addAddress = async (req, res) => {
    try {
        const { fullname, phone, addressLine, city, state, pincode } = req.body;
        if (!fullname || !phone || !addressLine || !city || !state || !pincode) {
            return res.status(400).json({
                message: 'All fields are required.'

            })

        }
        // SAVE ADDRESS IN DATABASE 

        await Address.create({
            user: req?.user?._id,
            fullname,
            phone,
            addressLine,
            city,
            state,
            pincode
        })

        return res.status(201).json({ message: 'Address added successfully' })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

// UPDATE ADDRESS CONTROLLER 
export const updateAddress = async (req, res) => {
    try {
        const address = await Address.findOne({ user: req.user._id });

        if (!address) {
            return res.status(404).json({ message: 'Address not found. Add address first.' });
        }

        const { fullname, phone, addressLine, city, state, pincode } = req.body;

        if (fullname) address.fullname = fullname;
        if (phone) address.phone = phone;
        if (addressLine) address.addressLine = addressLine;
        if (city) address.city = city;
        if (state) address.state = state;
        if (pincode) address.pincode = pincode;

        await address.save();

        return res.status(200).json({ message: 'Address updated successfully', address });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// GET ADDRESS CONTROLLER 

export const getAddress = async (req, res) => {
    try {
        const address = await Address.findOne({ user: req.user._id })
        if (!address) {
            return res.status(404).json({ message: 'Address not found' })
        }

        return res.status(200).json({ address })



    } catch (error) {

        return res.status(500).json({ message: error.message })
    }
}