import toast from 'react-hot-toast'

export const useToast = () => {
  const showSuccess = (msg) => toast.success(msg)
  const showError = (msg) => toast.error(msg)
  const showInfo = (msg) => toast(msg)
  return { showSuccess, showError, showInfo }
}