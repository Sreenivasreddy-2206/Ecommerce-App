require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connection = require('./config/db');

// Routes
const productRoutes = require('./Routes/ProductRoutes');
const authRoutes = require('./Routes/AuthRoutes');

const app = express();

const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connection();

// Routes
app.use('/products', productRoutes);
app.use('/auth', authRoutes);

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});

// app.get('/products', async (req, res) => {
//     try {
//         const allproducts = await products.find()
//         res.status(200).json(allproducts)
//     } catch (err) {
//         res.status(500).json({ error: err.message })
//     }
// })

// app.post('/bulkproducts', async (req, res) => {
//     try {
//         await products.create(req.body)
//         res.status(201).json({ msg: 'Products saved' })
//     } catch (err) {
//         res.status(500).json({ error: err.message })
//     }
// })

// app.put('/products/:id', async (req, res) => {
//     try {
//         await products.findByIdAndUpdate(
//             req.params.id,
//             req.body,
//             { new: true }
//         )
//         res.status(200).json({ msg: 'Product updated' })
//     } catch (err) {
//         res.status(500).json({ error: err.message })
//     }
// })

// app.delete('/products/:id', async (req, res) => {
//     try {
//         await products.findByIdAndDelete(req.params.id)
//         res.status(200).json({ msg: 'Product deleted' })
//     } catch (err) {
//         res.status(500).json({ error: err.message })
//     }
// })

// // Registration
// app.post('/register', async (req, res) => {
//     try {
//         const { username, password, email, role } = req.body;

//         // Check for missing fields
//         if (!username || !password || !email || !role) {
//             return res.status(400).json({
//                 msg: 'Missing fields'
//             });
//         }

//         // Check whether user already exists
//         const checkUser = await users.findOne({
//             $or: [
//                 { username: username },
//                 { email: email }
//             ]
//         });

//         if (checkUser) {
//             return res.status(400).json({
//                 msg: 'User already exists'
//             });
//         }
//         // hash the password
//        let hashpassword = await  bcrypt.hash(password,10)

//         // Create new user
//         await users.create({
//             username,
//             password :hashpassword,
//             email,
//             role
//         });

//         //generate a JWT
//         //payload ,secretkey , expirydate
//         //.sign() is a method to creare a token

//         let payload = {user : username , emailid : email , role : role}
//         let token = await jwt.sign(payload , secretkey , {expiresIn : '9h'})
        
     

//         // Send welcome email
//       await mail(email, username);

//        res.status(201).json({
//     msg: 'Registration successful',
//     token: token
// });

//     } catch (err) {
//         res.status(500).json({
//             error: err.message
//         });
//     }
// });

//     //login workflow
//     app.post('/login', async (req, res) => {
//     try {
//         const { username, password } = req.body;

//         if (!username || !password) {
//             return res.status(400).json({
//                 msg: 'Missing fields'
//             });
//         }

//         const checkuser = await users.findOne({ username });

//         if (!checkuser) {
//             return res.status(404).json({
//                 msg: 'User not found'
//             });
//         }

//         const ishashverified = await bcrypt.compare(
//             password,
//             checkuser.password
//         );

//         if (!ishashverified) {
//             return res.status(401).json({
//                 msg: 'Invalid username or password'
//             });
//         }

//         const payload = {
//             user: checkuser.username,
//             emailid: checkuser.email,
//             role: checkuser.role
//         };

//         const token = jwt.sign(
//             payload,
//             secretkey,
//             { expiresIn: '1h' }
//         );

//         res.status(200).json({
//             msg: 'Login successful',
//             token
//         });

//     } catch (err) {
//         res.status(500).json({
//             error: err.message
//         });
//     }
// });