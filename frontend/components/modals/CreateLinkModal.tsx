import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@nextui-org/react";

import React from "react";
import { useRecoilState } from "recoil";
import { modalState, modalStateType } from "@/global/modal-states";
import { useRouter } from "next/navigation";
import { Select, SelectItem } from "@nextui-org/react";
import { LinksPageData, LinksPageDataTypes } from "@/constants/Strings";
import { Input } from "@nextui-org/react";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { getSupabaseCookie } from "@/constants/Functions";
import { createLink } from "@/constants/ApiFunctions";
import { refetchData } from "@/global/state";

export function CreateLinkModal() {
  const router = useRouter();
  const [currentModal, setcurrentModal] = useRecoilState(modalState);
  const [isRefetchData, setRefetchData] = useRecoilState(refetchData);

  const [isLoading, setisLoading] = useState(false);
  const [data, setData] = useState({
    socialMedia: "",
    username: "",
  });

  if (currentModal?.modalName != "CreateLinkModal") return null;

  const handleClose = () => {
    setcurrentModal({ modalName: null } as modalStateType);
    // set data to empty
    setData({ username: "", socialMedia: "" });
  };

  const handleCreateLink = () => {
    // if username and social media is empty then return
    if (!data?.username || !data?.socialMedia) {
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
          platform: data?.socialMedia,
        };
        // Sending Values to server
        const response = await createLink(HeaderData);

        // resolving the response from the server to the promise
        if (response?.error === 0) {
          resolve(`Successfully Created Link`);
          // setting global states
          setcurrentModal({ modalName: null } as modalStateType);
          setRefetchData(!isRefetchData);
          // set data to empty
          setData({ username: "", socialMedia: "" });
          // setting is loading to false
          setisLoading(false);
        } else if (response?.error === 1) {
          reject(response?.msg);
          // setting is loading to false
          setisLoading(false);
        }
      } catch (error) {
        reject(`[CLIENT_ERROR] at CreateLinkModal`);
        // setting is loading to false
        setisLoading(false);
      }
    });

    // Showing Toast To User
    toast.promise(promise, {
      loading: `Creating Link...`,
      success: (msg: any) => msg,
      error: (err: any) => err,
    });
  };

  const handleSocialMediaChange = (event: any) => {
    // we are getting index from event
    const index = event?.target?.value;
    // now we find using index in array and get the object
    const selectedSocialMedia = LinksPageData[index - 1];
    // now we set the state

    setData({ ...data, socialMedia: selectedSocialMedia?.title });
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
      onOpenChange={handleClose}
      isOpen={currentModal?.modalName === "CreateLinkModal" ? true : false}
    >
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">{`Create New Link`}</ModalHeader>
        <ModalBody>
          <div className="flex flex-col w-full gap-2">
            <Select
              onChange={(event) => handleSocialMediaChange(event)}
              label="Platform"
              size="sm"
              radius="sm"
              variant="bordered"
              classNames={{
                popoverContent: "bg-[#27272a] border-[#27272a] border-1 border-solid dark",
              }}
            >
              {LinksPageData?.map((link: LinksPageDataTypes) => (
                <SelectItem
                  color="primary"
                  key={link?.id}
                  value={link?.title}
                  textValue={capitalizeFirstLetter(link?.title)}
                  startContent={getIcon(link?.title, "30px")}
    
                >
                  {link?.name}
                </SelectItem>
              ))}
            </Select>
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
            endContent={<ChevronRight size={14} />}
            isLoading={isLoading}
          >
            Create Link
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

const getIcon = (platform: string, size: string) => {
  let icon = LinksPageData.find((link) => link.title === platform);

  return icon?.icon && React.cloneElement(icon.icon, { style: { height: size, width: size } });
};