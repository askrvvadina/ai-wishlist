const validateInput = ({ title, description }) => {
    const trimmedTitle = title?.trim() || ''
    const trimmedDescription = description?.trim() || ''

    if (!trimmedTitle) {
        return { valid: false, message: 'Title is required.' }
    }

    if (trimmedTitle.length < 4) {
        return { valid: false, message: 'Title must be at least 4 characters.' }
    }

    if (!trimmedDescription) {
        return { valid: false, message: 'Description is required.' }
    }

    return { valid: true, message: '' }
}

export default validateInput
