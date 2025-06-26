const mongoose= require('mongoose');
const mongoURL = 'mongodb+srv://haridha:nQKPlgjvRt4NlCF6@cluster0.b0uykuk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'; // Replace with your MongoDB URI
const connetDB =async () => {
    try {
        await mongoose.connect(mongoURL)
        console.log('mongodb connected')

    }
    catch (err) {
        console.error('Error connecting to MongoDB:', err.message);
        process.exit(1); // Exit the process with failure

        }
    }
    module.exports = connetDB;