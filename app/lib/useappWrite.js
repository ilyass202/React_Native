import { useEffect, useState } from "react"
import { Alert } from "react-native"


const useappWrite = (fn) => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const fetchData = async () => {
        setIsLoading(true);
        try{
            const result = await fn();
            setData(result);

        }catch(error){
            Alert.alert("Error", error.message);
        }
        setIsLoading(false);

    }
    const refetch = () => fetchData();
    useEffect(() => {
        fetchData();
    })
    return {data, isLoading, refetch};
}

export default useappWrite;




