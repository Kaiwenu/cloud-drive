import {useCallback} from "react";
import {useDropzone} from "react-dropzone";
import {Box, VStack, Image} from "@chakra-ui/react";
import {customerProfilePictureUrl, uploadCustomerProfilePicture} from "../../services/client.js";
import {errorNotification, successNotification} from "../../services/notification.js";

const MyDropzone = ({customerId, fetchCustomers}) => {
    const onDrop = useCallback(acceptedFiles => {
        const formData = new FormData();
        formData.append("file", acceptedFiles[0])
        uploadCustomerProfilePicture(
            customerId,
            formData
        ).then((res)=> {
            successNotification("Success", "Profile picture uploaded");
            fetchCustomers();
            }).catch((err)=>{
                errorNotification("Error", "Profile picture failed uplaod")

            })
    }, [])
    const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop})

    return (
        <Box {...getRootProps()}
            w={'100%'}
             textAlign={'center'}
             border={'dashed'}
             borderColor={'gray.200'}
             p={6}
             rounded={'md'}
             borderRadius={'3xl'}
        >
            <input {...getInputProps()} />
            {
                isDragActive ?
                    <p>Drop the picture here ...</p> :
                    <p>Drag 'n' drop some picture here, or click to select pictures</p>
            }
        </Box>
    )
}
const UpdateCustomerForm = ({fetchCustomers, initialValues, customerId}) => {

    return <>
        <VStack spacing={'5'} mb={'5'}>
            <Image borderRadius={'full'} boxSize={'150px'} objectFit={'cover'} src={customerProfilePictureUrl(customerId)}/>
            <MyDropzone customerId={customerId}
                        fetchCustomers={fetchCustomers}/>
        </VStack>


    </>

}

export default UpdateCustomerForm;