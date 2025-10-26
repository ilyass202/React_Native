import { Client, Account, Databases, Query, Storage, Avatars} from "react-native-appwrite";
import { ID } from "react-native-appwrite";
export const appWriteConfig ={
    endpoint: "https://cloud.appwrite.io/v1",
    platform: 'com.ilyass.eladi',
    projectId: '68f4f61f003ded3746bf',
    databaseId: '68f4f7fb001e585850aa',
    usersCollectionId: 'users',
    videoCollectionId: 'videocollectionid',
    storageId:'68f4fd84000636eca26e'
}
const {
    endpoint,
    projectId,
    databaseId,
    videoCollectionId,
    storageId
} = appWriteConfig;
const client = new Client();
const avatars = new avatars(client);
const databases = new Databases(client);
client.setEndpoint(appWriteConfig.endpoint).setProject(appWriteConfig.projectId).setPlarform(appWriteConfig.platform);
const account = new Account (client);
export const createUser = async(email, password, username)=>{
    try {
        const newAccount = await account.create(ID.unique(), email, password, username);
        if(!newAccount) throw new Error ('Account not created');
        const avatar = avatars.getInitials(username);
        await SignIn(email, password);
        const newUser = await databases.createDocument(appWriteConfig.databaseId, appWriteConfig.usersCollectionId, ID.unique(), {
            accountId: newAccount.$id,
            username,
            email,
            password,
            avatar: avatar
        });
        return newUser;
    } catch (error) {
        throw new Error (error)  
    }

}
export const SignIn = async(email, password)=>{
    try {
        const session = await account.createEmailSession(email, password);
        return session;
    } catch (error) {
        throw new Error(error);
    }
}


export const getAllPost = async () =>{
    try{
        const post = await databases.listDocuments(
            databaseId,
            videoCollectionId
        )
        return post.documents;

    }catch(error){
        throw new Error(error)
    }
}
export const getTrendingPosts = async () =>{
    try{
        const post = await databases.listDocuments(
            databaseId,
            videoCollectionId,
            [Query.orderDes('$createdAt'), Query.limit(5)]
        )
        return post.documents;
    }catch(error){
        throw new Error(error);
    }

}
export const getPostsBySearch = async (query) => {
    try {
        const post = await databases.listDocuments(
            databaseId,
            videoCollectionId,
            [Query.search('title'), query]
    )
    return post.documents;
}
    catch (error){
        throw new Error(error);
    }

}
export const getFilePreview = async (fileId, type) =>{
    let fileUrl; //we create a global variable for the type
    if(type === "image"){
        fileUrl = storage.getFilePreview(storageId, fileId);
    }else if (type === "video"){
        fileUrl = storage.getFilePreview(storageId, fileId, 2000, 2000 , 'top', 100);

    }else{
        throw new Error('invalid fileUrl');
    }
    if(!fileUrl) throw new Error;
}
export const getPostsBuUser = async (userId) => {
    try{
        const post = await databases.listDocuments(
            databaseId,
            videoCollectionId,
            [Query.equal('userId', userId), Query.orderDesc('$createdAt')]
        )
        return post.documents;
    }
    catch(error){
        throw new Error(error);
    }
}
export const signout = async () => {
    try {
        const session = account.deleteSession
        return session;
    } catch (error) {
        throw new Error(error)
        
    }
}
export const uploadFile = (file, type)=> {
    if(!file) return;
    const {mimeType, ...rest} = file
    const asset = {
        name: file.fileName,
        type: file.mimeType, 
        size: file.fileSize,
        uri: file.uri
    }
    try{
      const uploadFile = storage.createFile({
        storageId,
        asset
      })
     return getFilePreview(uploadFile.$id, type);
    }
    catch(error){
        throw new Error(error)
    }
}
export const sendFile = async(forms)=>{
    try{
 const [thumbaiUrl, videoUrl] = await Promise.all([
    uploadFile(forms.video, "video"),
    uploadFile(forms.image, "image")
 ]
)
 const newPost = document.createDocument({
    user: forms.userId,
    thumbail: thumbaiUrl,
    video: videoUrl,
    creator: forms.creator,
    prompt: forms.prompt
 })
 return newPost;
}
catch(error){
    throw new Error(error);
}

}
export const getCurrentUser = async() =>{
    try {
        const currentAcount = await account.get();
        if(!currentAcount) throw new Error('No user logged in');
        const currentUser = await databases.listDocuments(
            appWriteConfig.databaseId,
            appWriteConfig.usersCollectionId,
            [Query.equal('accountId', currentAcount.$id)]
        )
        return currentUser.documents[0];
    } catch (error) {
        throw new Error(error);
    }
}
