import { initializeApp } from "firebase/app";
import { 
        createUserWithEmailAndPassword, 
        getAuth, 
        signInWithEmailAndPassword, 
        signOut
    } from "firebase/auth"
import { 
        addDoc, 
        collection, 
        getFirestore 
    } from "firebase/firestore"
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyD2JG7UEbcU7PEmj3oTnulxAz_0d5lzXjM",
  authDomain: "netflix-clone-c87b1.firebaseapp.com",
  projectId: "netflix-clone-c87b1",
  storageBucket: "netflix-clone-c87b1.firebasestorage.app",
  messagingSenderId: "17115696650",
  appId: "1:17115696650:web:8521a775c00a26195d99f3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app)

const signUp = async (name, email, password) => {
    try{
        const res = await createUserWithEmailAndPassword(auth, email, 
            password);
            const user = res.user;
            await addDoc(collection(db, "user"), {
                uid: user.uid,
                name,
                authoProvider: "local",
                email,
            });
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}

const login = async(email, password) => {
    try{
        await signInWithEmailAndPassword(auth, email, password)
    } catch(error){
        console.log(error)
        toast.error(error.code)
    }
}

const logout = () => {
    signOut(auth)
}

export {auth, db, signUp, login, logout}