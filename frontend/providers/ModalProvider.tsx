"use client";
import { CreateLinkModal } from "@/components/modals/CreateLinkModal";
import { EditLinkModal } from "@/components/modals/EditLinkModal";
import { LogoutModal } from "@/components/modals/LogoutModal";
import React, { Fragment, useState, useEffect } from "react";

export const ModalProvider = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <Fragment>
      <LogoutModal />
      <CreateLinkModal />
      <EditLinkModal />
    </Fragment>
  );
};
