import Modal from "react-bootstrap/Modal";
import Button, { ButtonSizeEnum, ButtonTypeEnum } from "@/*/component/ui/button/button.jsx";
import { Form, Formik } from "formik";
import FormSelect, { toFormSelectOptions } from "@/*/component/ui/form-contol/form-select.jsx";
import FormField from "@/*/component/ui/form-contol/form-field.jsx";
import { useDispatch, useSelector } from "react-redux";
import { changeMemberStatus, editUser, inviteUser } from "@slices/membersSlice.js";
import ToastNotification from "@/*/component/ui/toast-notification/toast-notification.jsx";
import { toast } from "react-toastify";
import * as Yup from "yup";
import Loader from "@/*/component/ui/loader/Loader.jsx";
import { useMemo, useState } from "react";
import Icon from "@/*/component/ui/icon/icon.jsx";

const validationSchema = Yup.object().shape({
    email: Yup.string()
            .email("Invalid email address")
            .required("Email is required"),
    name: Yup.string().required("Name is required"),
    role: Yup.string().required("Role is required"),
});
export const EditUserModal = ({showEditUserModal, hideEditUserModal, user}) => {
    const dispatch = useDispatch();
    const roles = useSelector((state) => state.members.roles.list);
    const userBlocked = useMemo(() => (user?.status === 2), [user]);
    const [loading, setLoading] = useState(false);

    const initialFilterState = () => ({
        email: user?.email || '',
        name: user?.name || '',
        role: user?.role || '',
    });

    const handleSubmit = async (values, {setSubmitting, resetForm}) => {
        setLoading(true);
        const params = {...values};
        try {
            const action = user?.id ? editUser : inviteUser;
            if (user?.id) {
                params.id = user.id;
            }
            const res = await dispatch(action(params)).unwrap();
            if (res.error_code) {
                throw new Error(res.error_message);
            }
            toast.success(user?.id ? "User updated successfully" : "Invitation sent successfully");
            hideEditUserModal();
            resetForm();
        } catch (error) {
            const errorMessage = typeof error === "string" ? error : error.message || "An error occurred";
            toast.error(errorMessage);
            setLoading(false);
        } finally {
            setSubmitting(false);
            setLoading(false);
        }
    };

    const onChangeMemberStatus = async (resetForm) => {
        setLoading(true);
        try {

            const status = userBlocked ? 1 : 2;
            const params = {id: user.id, status};
            await dispatch(changeMemberStatus(params));
            toast.success( "Status successfully changed");
            hideEditUserModal();
            resetForm();
        } catch (error) {
            const errorMessage = typeof error === "string" ? error : error.message || "An error occurred";
            toast.error(errorMessage);
            setLoading(false);
        } finally {
            setLoading(false);
        }
    }

    return (<>
        <Modal className="edit-user-modal ui-modal" show={showEditUserModal}
               onHide={hideEditUserModal}>
            <Modal.Header closeButton>
                {user?.id ? 'Edit Member' : 'Invite Member'}

            </Modal.Header>
            <Modal.Body>
                <div className="relative">
                    <Formik
                            initialValues={initialFilterState()}
                            onSubmit={handleSubmit}
                            validationSchema={validationSchema}
                    >
                        {({isValid, resetForm}) => {
                            return (
                                    <Form className="edit-user-form">
                                        <FormField label="Email"
                                                   className=""
                                                   placeholder="Member email"
                                                   name="email"
                                        />
                                        <FormField label="Name"
                                                   className=""
                                                   placeholder="Name"
                                                   maxLength={50}
                                                   name="name"
                                        />
                                        <FormSelect label="Role"
                                                    name="role"
                                                    className=""
                                                    options={toFormSelectOptions(roles, 'value', 'name')}/>
                                        {user?.id && <div>
                                            <Button onClick={() => onChangeMemberStatus(resetForm)}
                                                    size={ButtonSizeEnum.M}
                                                    type={ButtonTypeEnum.Accent}>
                                                <Icon name="delete" size={20} className="primary-icon-stroke"/>
                                                {userBlocked ? 'Activate Member' : 'Block Member'}
                                            </Button>
                                        </div>
                                        }
                                        <div className="ui-modal-footer w-full flex justify-end gap-2">
                                            <Button onClick={() => hideEditUserModal()}
                                                    size={ButtonSizeEnum.M}
                                                    type={ButtonTypeEnum.Accent}>
                                                Cancel
                                            </Button>
                                            <Button className="apply-button"
                                                    buttonType="submit"
                                                    disabled={!isValid}
                                                    size={ButtonSizeEnum.M}
                                                    type={ButtonTypeEnum.Primary}>
                                                {user?.id ? 'Save' : 'Invite'}
                                            </Button>
                                        </div>
                                    </Form>
                            )
                        }}

                    </Formik>
                    {loading &&
                            <Loader isOverlay={true} size={56}/>}
                </div>
            </Modal.Body>
        </Modal>
        <ToastNotification/>
    </>)
}