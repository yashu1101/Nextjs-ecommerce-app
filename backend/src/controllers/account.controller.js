import { Address } from "../models/address.model.js";
import { Cart } from "../models/cart.model.js"
import { Order } from "../models/order.model.js"
import { User } from "../models/user.model.js"
import { Wishlist } from "../models/wishlist.model.js"
import bcrypt from 'bcrypt'

export const deleteAccount = async (req, res) => {
    try {
        const { password } = req.body;
    
        const userId = req.user._id;

        // TAKE PASSWORD FROM BODY 
        if (!password) {
            return res.status(400).json({ message: 'Password is required.' })
        }

        // CHECK ACCOUNT EXIST OR NOT 

        const account = await User.findById(userId);
        if (!account) {
            return res.status(404).json({ message: 'Account not found.' });
        }

        // CONFIRM PASSWORD BEFORE ACCOUNT DELETION 

        const isPasswordCompared = await bcrypt.compare(password, account.password)

        if (!isPasswordCompared) {
            return res.status(400).json({
                message: 'Password is incorrect.'
            })
        }


        // CHECK ACTIVE ORDER STATUS 
        const orders = await Order.find({ user: userId });
        const hasActiveOrder = orders.some((order) => {
            const status = order.status?.toLowerCase();
            return status === 'pending' || status === 'shipped';
        });

        if (hasActiveOrder) {
            return res.status(400).json({
                message: 'You have active orders. Delete account after delivery or cancellation.',
            });
        }
        // DELETE WISHLIST 
        await Wishlist.findOneAndDelete({ user: userId });


        // DELETE CART 
        await Cart.findOneAndDelete({ user: userId });

        // SET USER NULL BEFORE DELETE ACCOUNT 
        await Order.updateMany(
            { user: userId },
            { $set: { user: null } }

        );

        // DELETE ADDRESS 


        await Address.deleteMany({ user: req.user._id })


        // DELETE USER 
        await User.findByIdAndDelete(userId);

     

        return res.status(200).json({ message: 'Account successfully deleted.' });
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ message: error.message || 'Something went wrong.' });
    }
};