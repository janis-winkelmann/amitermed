import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@nextui-org/react";
import { useRecoilState } from "recoil";
import { modalState, modalStateType } from "@/global/modal-states";
import { useRouter } from "next/navigation";
import { Select, SelectItem, useDisclosure } from "@nextui-org/react";
import { LinksPageData, LinksPageDataTypes } from "@/constants/Strings";
import { Input } from "@nextui-org/react";
import { ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import { getSupabaseCookie } from "@/constants/Functions";
import { createLink } from "@/constants/ApiFunctions";
import { refetchData } from "@/global/state";

export function EditLinkModal() {
  const router = useRouter();
  const [currentModal, setcurrentModal] = useRecoilState(modalState);
  const [isRefetchData, setRefetchData] = useRecoilState(refetchData);
  const [isLoading, setisLoading] = useState(false);
  const [data, setData] = useState({
    username: "",
  });

  if (currentModal?.modalName != "EditLinkModal") return null;

  const modalData = currentModal?.modalData;

  const handleClose = () => {
    setcurrentModal({ modalName: null } as modalStateType);
    // set data to empty
    setData({ username: "" });
  };

  const handleCreateLink = () => {
    // if username and social media is empty then return
    if (!data?.username) {
      toast.error("Please fill in all the fields");
      return;
    }

    // now we can create the link
    // set is sending data to true
    setisLoading(true);

    let promise = new Promise(async function (resolve, reject) {
      try {
        // header data
        const HeaderData = {
          username: data?.username,
          platform: modalData?.fieldName,
        };
        // Sending Values to server
        const response = await createLink(HeaderData);

        // resolving the response from the server to the promise
        if (response?.error === 0) {
          resolve(`Username updated`);
          //  setting global states
          setcurrentModal({ modalName: null } as modalStateType);
          setRefetchData(!isRefetchData);
          // set data to empty
          setData({ username: "" });
          // setting is loading to false
          setisLoading(false);
        } else if (response?.error === 1) {
          reject(response?.msg);
          // setting is loading to false
          setisLoading(false);
        }
      } catch (error) {
        reject(`[CLIENT_ERROR] at EditLinkModal`);
        // setting is loading to false
        setisLoading(false);
      }
    });

    // Showing Toast To User
    toast.promise(promise, {
      loading: `Updating Username...`,
      success: (msg: any) => msg,
      error: (err: any) => err,
    });
  };

  const handleUsernameChange = (event: any) => {
    // we are getting direct string in event so we set it
    setData({ ...data, username: event });
  };

  const capitalizeFirstLetter = (string: string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  return (
    <Modal
      className="bg-[#0e1015] border-[#1e1f22] border-1 border-solid dark"
      backdrop="opaque"
      hideCloseButton
      placement="auto"
      isDismissable={true}
      onOpenChange={handleClose}
      isOpen={currentModal?.modalName === "EditLinkModal" ? true : false}
    >
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1 capitalize">{`Edit ${modalData?.fieldName} Username`}</ModalHeader>
        <ModalBody>
          <div className="flex flex-col w-full gap-2">
            <Input
              onValueChange={(event) => handleUsernameChange(event)}
              type="text"
              size="sm"
              radius="sm"
              label="Platform"
              value={capitalizeFirstLetter(modalData?.fieldName)}
              isDisabled={true}
              variant="bordered"
            />
            {/* input the username */}
            <Input
              onValueChange={(event) => handleUsernameChange(event)}
              size="sm"
              radius="sm"
              type="text"
              label="Username"
              variant="bordered"
            />
          </div>
        </ModalBody>
        <ModalFooter>
          {/* we will hide close button when request is going on so user wont close modal thorugh request going on */}
          {!isLoading && (
            <Button
              color="primary"
              variant="light"
              onPress={() => handleClose()}
            >
              Close
            </Button>
          )}
          <Button
            color="primary"
            variant="solid"
            onPress={() => handleCreateLink()}
            endContent={<ChevronRight size={15} />} 
            isLoading={isLoading}
          >
            Update Username
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
