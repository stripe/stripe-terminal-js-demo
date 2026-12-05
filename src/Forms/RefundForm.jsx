import * as React from "react";

import Button from "../components/Button/Button.jsx";
import Icon from "../components/Icon/Icon.jsx";
import Group from "../components/Group/Group.jsx";
import Link from "../components/Link/Link.jsx";
import Section from "../components/Section/Section.jsx";
import Text from "../components/Text/Text.jsx";
import TextInput from "../components/TextInput/TextInput.jsx";

class RefundForm extends React.Component {
  render() {
    return (
      <>
        <Group direction="column" spacing={0}>
          <Section position="first">
            <Group direction="column" spacing={8}>
              <Text size={16} color="dark">
                Interac in-person refund
              </Text>
              <Text size={12} color="lightGrey">
                In-person refunds are only supported for Interac payments in
                Canada. To refund other card-present payments, use the{" "}
                <Link
                  size={12}
                  href="https://docs.stripe.com/api/refunds/create"
                  text="Refunds API"
                  newWindow
                />
                .
              </Text>
            </Group>
          </Section>
          <Section position="last">
            <Group direction="column">
              <Group
                direction="row"
                alignment={{
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <Text size={12} color="dark">
                  Charge ID
                </Text>
                <TextInput
                  value={this.props.chargeID}
                  onChange={this.props.onChangeChargeID}
                />
              </Group>
              <Group
                direction="row"
                alignment={{
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <Text size={12} color="dark">
                  Refund amount
                </Text>
                <TextInput
                  value={this.props.refundAmount}
                  onChange={this.props.onChangeRefundAmount}
                />
              </Group>
              <Button
                color="white"
                onClick={this.props.onClickProcessRefund}
                disabled={this.props.cancelableRefund}
                justifyContent="left"
              >
                <Group direction="row">
                  <Icon icon="list" />
                  <Text color="blue" size={14}>
                    Process Interac refund
                  </Text>
                </Group>
              </Button>
              <Button
                color="white"
                onClick={this.props.onClickCancelRefund}
                disabled={!this.props.cancelableRefund}
                justifyContent="left"
              >
                <Group direction="row">
                  <Icon icon="cancel" />
                  <Text color="blue" size={14}>
                    Cancel refund
                  </Text>
                </Group>
              </Button>
            </Group>
          </Section>
        </Group>
      </>
    );
  }
}

export default RefundForm;
