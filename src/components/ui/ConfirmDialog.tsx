import {Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from "@mui/material"

interface ConfirmDialogProps {
    title: string
    message: string
    confirmLabel: string
    isPending: boolean
    error?: string
    onConfirm: () => void
    onClose: () => void
}

export function ConfirmDialog({title, message, confirmLabel, isPending, error, onConfirm, onClose}: ConfirmDialogProps) {
    return (
        <Dialog open onClose={onClose}>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>
                <DialogContentText>{message}</DialogContentText>
                {error && <Alert severity="error" sx={{mt: 2}}>{error}</Alert>}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button color="error" variant="contained" onClick={onConfirm} loading={isPending}>
                    {confirmLabel}
                </Button>
            </DialogActions>
        </Dialog>
    )
}
