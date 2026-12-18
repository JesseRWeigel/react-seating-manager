import React from 'react'
import { withStyles } from 'material-ui/styles'
import Paper from 'material-ui/Paper'

const styles = theme => ({
  seat: {
    color: '#fff',
    backgroundColor: 'green',
    border: 0,
    font: 'inherit',
    padding: '8px',
    margin: '4px',
    cursor: 'pointer',
  },
  seatText: {
    display: 'block',
  },
})

class Seat extends React.Component {
  componentDidMount() {
    this.setState({ reserved: this.props.reserved })
  }

  clickHandler = (row, col) => {
    if (this.props.reserved) {
      this.props.cancel(row, col)
    } else {
      this.props.reserve(row, col)
    }
  }

  render() {
    const { classes, row, col, reserved } = this.props

    return (
      <Paper
        component="button"
        type="button"
        className={classes.seat}
        aria-label={`Row ${row + 1}, Seat ${col + 1}`}
        aria-pressed={reserved}
        style={{ backgroundColor: `${reserved ? 'red' : 'green'}` }}
        onClick={() => this.clickHandler(row, col)}
      >
        <span className={classes.seatText}>{`R${row + 1}`}</span>
        <span className={classes.seatText}>{`C${col + 1}`}</span>
      </Paper>
    )
  }
}

export default withStyles(styles)(Seat)
