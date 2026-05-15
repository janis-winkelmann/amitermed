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
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutModal() {
  const [currentModal, setcurrentModal] = useRecoilState(modalState);
  const [isLoading, setisLoading] = useState(false);
  const supabase = createClientComponentClient();
  const router = useRouter();

  if (currentModal?.modalName != "logoutModal") return null;

  const handleClose = () => {
    setcurrentModal({ modalName: null } as modalStateType);
  };

  const handleLogout = async () => {
    try {
      // loading state to logout button
      setisLoading(true);

      // logging out user
      await supabase.auth.signOut();
      // refreshing page
      router.push("/");

      // close modal
      handleClose();
    } catch (error) {
      alert(`Failed To Logout!`);
    }
  };

  return (
    <Modal
      className="bg-modalColor"
      backdrop="blur"
      hideCloseButton
      isOpen={currentModal?.modalName === "logoutModal" ? true : false}
    >
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">{`Attention ⚠️`}</ModalHeader>
        <ModalBody>
          <p>
            {`You are about to logout from your account. Are you sure you want to continue?`}
          </p>
        </ModalBody>
        <ModalFooter>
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
            isLoading={isLoading}
            onPress={async () => await handleLogout()}
          >
            Logout
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
